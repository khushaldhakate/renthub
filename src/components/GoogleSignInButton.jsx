import { useEffect } from 'react'

export default function GoogleSignInButton({ onSuccess, onError }) {
  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) {
      return
    }

    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]')
    const initializeGoogle = () => {
      if (!window.google?.accounts?.id) {
        return
      }

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          if (response.credential) {
            onSuccess(response.credential)
          } else {
            onError?.('Google sign in failed')
          }
        },
      })

      const buttonContainer = document.getElementById('google-signin-button')
      if (buttonContainer) {
        buttonContainer.innerHTML = ''
        window.google.accounts.id.renderButton(buttonContainer, {
          theme: 'outline',
          size: 'large',
          width: 280,
        })
      }
    }

    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      script.onload = initializeGoogle
      script.onerror = () => onError?.('Unable to load Google sign-in script')
      document.body.appendChild(script)
    } else {
      initializeGoogle()
    }

    return () => {
      const container = document.getElementById('google-signin-button')
      if (container) {
        container.innerHTML = ''
      }
    }
  }, [onSuccess, onError])

  return <div id="google-signin-button" className="mt-4" />
}
