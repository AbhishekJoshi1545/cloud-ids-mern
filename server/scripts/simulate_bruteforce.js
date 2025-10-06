import axios from 'axios'

const baseURL = process.env.API_URL || 'http://localhost:5000/api'

async function run() {
  console.log('Simulating brute force attempts...')
  for (let i = 0; i < 7; i++) {
    try {
      await axios.post(`${baseURL}/auth/login`, { email: 'nope@example.com', password: 'wrongpass' })
    } catch (e) {
      console.log(`Attempt ${i + 1} failed as expected`)
    }
  }
  console.log('Done. Check alerts via websocket and logs collection.')
}

run()
