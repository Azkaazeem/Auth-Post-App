import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// 🪪 your project info:
const SUPABASE_URL = 'https://goubyfzeuelaaczrlcug.supabase.co'
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdvdWJ5ZnpldWVsYWFjenJsY3VnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2NjYxNDcsImV4cCI6MjA3ODI0MjE0N30.Ottl4hNxHXnfPQsoSf2o-CJdLsHDj0vo4ycTpRqvlBA'
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

// 🌙 theme toggle
const themeBtn = document.getElementById('theme-btn')
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark')
  })
}

// 🧾 Sign Up
const signupBtn = document.getElementById('signup-btn')
if (signupBtn) {
  signupBtn.addEventListener('click', async () => {
    const email = document.getElementById('signup-email').value
    const password = document.getElementById('signup-password').value
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) alert(error.message)
    else {
      alert('Account created!')
      window.location.href = 'index.html'
    }
  })
}

// 🔑 Sign In
const signinBtn = document.getElementById('signin-btn')
if (signinBtn) {
  signinBtn.addEventListener('click', async () => {
    const email = document.getElementById('signin-email').value
    const password = document.getElementById('signin-password').value
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    else window.location.href = 'home.html'
  })
}

// 🚪 Logout
const logoutBtn = document.getElementById('logout-btn')
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut()
    window.location.href = 'index.html'
  })
}

// 📤 Upload Post
const uploadBtn = document.getElementById('upload-btn')
if (uploadBtn) {
  uploadBtn.addEventListener('click', async () => {
    const desc = document.getElementById('desc').value
    const file = document.getElementById('file-input').files[0]
    const user = (await supabase.auth.getUser()).data.user
    if (!user) {
      alert('Please log in first!')
      return
    }

    // Upload file to storage
    const fileName = `${Date.now()}_${file.name}`
    const { error: uploadError } = await supabase.storage
      .from('posts')
      .upload(fileName, file)

    if (uploadError) {
      alert('File upload failed!')
      return
    }

    const fileUrl = `${SUPABASE_URL}/storage/v1/object/public/posts/${fileName}`

    // Store post data in database
    await supabase.from('posts').insert([{ user_id: user.id, desc, image_url: fileUrl }])
    alert('Post uploaded!')
  })
}
