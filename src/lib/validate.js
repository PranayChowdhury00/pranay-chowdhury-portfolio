const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values) {
  const errors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (name.length < 2) errors.name = 'Please enter your full name.'
  if (!email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (subject.length < 3) errors.subject = 'Please add a short subject.'
  if (message.length < 10) errors.message = 'Please write a message of at least 10 characters.'
  if (message.length > 3000) errors.message = 'Message is too long (3000 characters max).'
  return errors
}
