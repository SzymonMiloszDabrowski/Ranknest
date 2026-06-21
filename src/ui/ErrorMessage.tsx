import { TEXT } from './styles'

interface ErrorMessageProps {
  message?: string | null
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null

  return <p className={`${TEXT.error} text-sm mt-1`}>{message}</p>
}
