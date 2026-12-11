Designing the file upload flow on S3 was part of my work on [Deelo’s](/work/deelo) AWS setup. The first decision in any upload flow is where the bytes travel. Sending files through your API server works, but it ties up the server for the length of every upload, makes request size limits your problem, and pays for the bandwidth twice. With presigned URLs the client uploads straight to S3, and the API only decides who may upload what. Here is that flow and the details that make it safe.

## The flow

1. The client asks the API for permission to upload, sending the file's type and size.
2. The API checks the user may upload it, picks the object key, and returns a presigned request that is valid for a few minutes.
3. The client uploads the file directly to S3 with that request.
4. The client tells the API the upload finished. The API checks the object exists and records it against the right booking, profile or document.

The API never touches the file's bytes, and S3 accepts only the exact upload the API signed.

## Signing a PUT

The simplest presigned request is a `PUT` URL, made with the AWS SDK for JavaScript v3:

```ts
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { randomUUID } from 'node:crypto'

const s3 = new S3Client({ region: process.env.AWS_REGION })

export async function createUpload(userId: string, contentType: string) {
  const key = `uploads/${userId}/${randomUUID()}`

  const url = await getSignedUrl(
    s3,
    new PutObjectCommand({ Bucket: process.env.UPLOAD_BUCKET, Key: key, ContentType: contentType }),
    { expiresIn: 300 }, // seconds
  )

  return { key, url }
}
```

The client then sends the file with `fetch(url, { method: 'PUT', body: file, headers: { 'Content-Type': contentType } })`. The content type has to match the one that was signed, or S3 rejects the request.

## Enforce a size limit with a presigned POST

A presigned `PUT` cannot cap the file size. If limits matter, and for user uploads they do, use a presigned `POST` instead. Its policy can require a size range and a content type, and S3 enforces both:

```ts
import { createPresignedPost } from '@aws-sdk/s3-presigned-post'

const { url, fields } = await createPresignedPost(s3, {
  Bucket: process.env.UPLOAD_BUCKET!,
  Key: key,
  Conditions: [
    ['content-length-range', 1, 10 * 1024 * 1024], // 1 byte to 10 MB
    ['eq', '$Content-Type', contentType],
  ],
  Fields: { 'Content-Type': contentType },
  Expires: 300,
})
```

The client sends a `multipart/form-data` request to `url` with every field in `fields`, followed by the file as the last field named `file`.

## Details that make it safe

**Choose the key on the server.** Never let the client pick the object key, or one user can overwrite another's files. A prefix per user plus a random id keeps keys unguessable and easy to clean up.

**Allow only the types you expect.** Check the requested content type against an allowlist before signing anything, and keep the expiry short.

**Verify on completion.** When the client reports the upload is done, call `HeadObject` to confirm the object exists and its size and type are what was agreed, before linking it to anything.

**Clean up abandoned uploads.** Some uploads start and are never confirmed. Upload into a temporary prefix and move or tag files once they are confirmed, and add an S3 lifecycle rule that deletes anything left in the temporary prefix after a day.

**Configure CORS on the bucket.** Browser uploads need a CORS rule allowing your site's origin and the `PUT` or `POST` method; without it the upload fails before reaching S3.

**Keep the bucket private.** Serve files back through presigned `GET` URLs or a CloudFront distribution with origin access control, not through public objects.

## Why this is the default I reach for

Presigned uploads keep large files off your servers, scale with S3 instead of with your instance size, and reduce the API's job to the part it is good at: deciding who is allowed to do what. The extra steps, a server-chosen key, a size policy, and a check on completion, are what turn it from a shortcut into a design you can trust.
