import { useAuth } from '../contexts/AuthContext'

function Home() {
  const { user, signOut } = useAuth()

  return (
    <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px' }}>
      <h1>Welcome to HamLearning</h1>
      {user ? (
        <div>
          <p>Logged in as: {user.email}</p>
          <button 
            onClick={signOut}
            style={{ padding: '10px 20px', cursor: 'pointer' }}
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div>
          <p>Please log in to continue</p>
          <a href="/login">Go to Login</a>
        </div>
      )}
    </div>
  )
}

export default Home
