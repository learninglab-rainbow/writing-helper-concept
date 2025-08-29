import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function SecretPage() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/')
  }

  const user = await currentUser()

  return (
    <div className="font-sans min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">🔐 Secret Page</h1>
      
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-green-800 mb-4">Welcome to the secret area!</h2>
        <p className="text-green-700">This page is only accessible to authenticated users.</p>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Your User Information:</h3>
        <div className="space-y-2">
          <p><strong>User ID:</strong> {user?.id || 'N/A'}</p>
          <p><strong>Email:</strong> {user?.primaryEmailAddress?.emailAddress || 'N/A'}</p>
          <p><strong>First Name:</strong> {user?.firstName || 'N/A'}</p>
          <p><strong>Last Name:</strong> {user?.lastName || 'N/A'}</p>
          <p><strong>Username:</strong> {user?.username || 'N/A'}</p>
          <p><strong>Created:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
          <p><strong>Last Sign In:</strong> {user?.lastSignInAt ? new Date(user.lastSignInAt).toLocaleDateString() : 'N/A'}</p>
        </div>
        
        {user?.imageUrl && (
          <div className="mt-4">
            <p><strong>Profile Image:</strong></p>
            <img 
              src={user.imageUrl} 
              alt="Profile" 
              className="w-16 h-16 rounded-full mt-2"
            />
          </div>
        )}
      </div>
    </div>
  )
}