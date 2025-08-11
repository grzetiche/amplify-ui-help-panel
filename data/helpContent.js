/**
 * Default help content for common Amplify use cases
 * This can be extended or overridden by applications
 */
export const defaultHelpContent = {
  'bucket-list': {
    title: 'Amazon S3 buckets',
    content: 'Amazon S3 buckets are containers that hold your files (objects). Each bucket has a unique name and is located in a specific AWS Region.',
    sections: [
      {
        heading: 'Create a bucket',
        content: 'Choose <strong>Create bucket</strong> to create a new Amazon S3 bucket. Bucket names must be globally unique and follow naming conventions.'
      },
      {
        heading: 'Bucket permissions',
        content: 'Configure bucket permissions to control who can access your bucket and its contents.'
      }
    ],
    links: [
      {
        text: 'S3 bucket naming rules',
        url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html'
      }
    ]
  },

  'object-list': {
    title: 'S3 Objects',
    content: 'Objects are the files stored in your S3 buckets. Each object consists of data and metadata.',
    sections: [
      {
        heading: 'Uploading objects',
        content: 'Drag and drop files or click "Upload" to add objects to your bucket. You can upload files up to 5TB in size.'
      },
      {
        heading: 'Object permissions',
        content: 'Set permissions for individual objects to control access.'
      }
    ],
    links: [
      {
        text: 'Uploading objects to S3',
        url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/upload-objects.html'
      }
    ]
  },

  'object-upload': {
    title: 'Upload files',
    content: 'Upload files to your S3 bucket using drag and drop or the file picker.',
    sections: [
      {
        heading: 'Supported file types',
        content: 'You can upload any file type to S3. Common formats include images, documents, videos, and archives.'
      },
      {
        heading: 'Upload progress',
        content: 'Monitor upload progress in the status bar. Large files are automatically uploaded in parts for better reliability.'
      }
    ]
  },

  'bucket-create': {
    title: 'Create a new bucket',
    content: 'Create a new S3 bucket to store your files.',
    sections: [
      {
        heading: 'Bucket name',
        content: 'Choose a unique bucket name that follows S3 naming conventions. Names must be 3-63 characters long and contain only lowercase letters, numbers, and hyphens.'
      },
      {
        heading: 'Region selection',
        content: 'Select the AWS Region where your bucket will be created. Choose a region close to your users for better performance.'
      }
    ]
  },

  'object-delete': {
    title: 'Delete objects',
    content: 'Remove objects from your S3 bucket.',
    sections: [
      {
        heading: 'Single object deletion',
        content: 'Select an object and choose "Delete" to remove it from your bucket.'
      },
      {
        heading: 'Multiple object deletion',
        content: 'Select multiple objects and choose "Delete" to remove them all at once.'
      }
    ]
  },

  // Generic Amplify contexts
  'auth-signin': {
    title: 'Sign in to your account',
    content: 'Enter your credentials to access your account.',
    sections: [
      {
        heading: 'Forgot password?',
        content: 'Click "Forgot password" to reset your password via email.'
      }
    ]
  },

  'auth-signup': {
    title: 'Create an account',
    content: 'Sign up for a new account to get started.',
    sections: [
      {
        heading: 'Password requirements',
        content: 'Your password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters.'
      }
    ]
  }
};
