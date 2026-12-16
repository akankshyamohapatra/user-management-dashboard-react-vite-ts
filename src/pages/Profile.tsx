function Profile() {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold">My Profile</h2>
          <p className="text-gray-500 mt-1">
            View your account information.
          </p>
        </div>
  
        <div className="bg-white rounded-xl border p-6 shadow-sm space-y-4">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-medium">Admin</p>
          </div>
  
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">admin@example.com</p>
          </div>
  
          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-medium">Administrator</p>
          </div>
        </div>
      </div>
    );
  }
  
  export default Profile;