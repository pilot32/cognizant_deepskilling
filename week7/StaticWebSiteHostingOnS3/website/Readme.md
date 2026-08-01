# Static Website Hosting on Amazon S3

## Architecture

Browser -> S3 static website bucket -> HTML/CSS/JS

## Prerequisites

- AWS account
- Static files: `index.html`, `style.css`, `script.js`, optional images

## Step 1: Login to AWS Console

1. Open the AWS Management Console.
2. Sign in with your AWS credentials.
3. Search for S3 in the service list.

## Step 2: Create an S3 Bucket

1. Choose Create bucket.
2. Enter a unique bucket name.
3. Select the required AWS Region.
4. Uncheck Block all public access.
5. Acknowledge the warning message.
6. Create the bucket.

## Step 3: Upload Website Files

1. Open the bucket.
2. Upload `index.html`, `style.css`, `script.js`, and `images/`.
3. Confirm the files are present at the bucket root.

## Step 4: Enable Static Website Hosting

1. Open Properties.
2. Find Static website hosting and choose Edit.
3. Enable static website hosting.
4. Set Index document to `index.html`.
5. Optionally set Error document to `error.html`.
6. Save the configuration.

## Step 5: Configure Bucket Policy

1. Open Permissions.
2. Go to Bucket Policy.
3. Paste the following policy and replace `YOUR_BUCKET_NAME` with your bucket name.

```json
{  "Version": "2012-10-17",  "Statement": [    {      "Sid": "PublicRead",      "Effect": "Allow",      "Principal": "*",      "Action": "s3:GetObject",      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"    }  ]}
```

## Step 6: Verify Public Access

1. Confirm Block Public Access is disabled for the bucket.
2. Confirm the bucket policy is attached.
3. Confirm the uploaded objects are reachable.

## Step 7: Access the Website

1. Copy the Bucket Website Endpoint from the Static website hosting section.
2. Open the endpoint in a browser.
3. Example endpoint: `http://your-bucket-name.s3-website-us-east-1.amazonaws.com`

## Complete Flow Diagram

Create Bucket -> Disable Public Block -> Upload Files -> Enable Hosting -> Add Bucket Policy -> Get Endpoint -> Access Website

## Folder Structure

```text
website/
|-- index.html
|-- style.css
|-- script.js
|-- error.html
|-- images/
|   `-- .gitkeep
`-- Readme.md
```

## Best Practices

- Keep `index.html` at the root.
- Use meaningful file names.
- Enable versioning for safer updates.
- Use CloudFront for HTTPS and better speed.
- Use Route 53 for custom domains.
- Keep only static content in the bucket.

## Optional Production Architecture

User -> Route 53 -> CloudFront -> S3 -> HTML/CSS/JS/Images

## Troubleshooting

| Issue | Solution |
| --- | --- |
| Access Denied | Check Bucket Policy |
| 403 Forbidden | Disable Block Public Access |
| 404 Error | Verify `index.html` exists |
| CSS/JS not loading | Check file paths |
| Website not opening | Verify Static Website Hosting is enabled |

## AWS Services Used

- Amazon S3
- IAM
- Bucket Policy
- Static Website Hosting
- CloudFront (optional)
- Route 53 (optional)

## Conclusion

Browser -> S3 bucket -> Static website hosting -> Public endpoint -> Website rendered successfully
