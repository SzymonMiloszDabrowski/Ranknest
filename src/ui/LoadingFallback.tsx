export const LoadingFallback = () => {
  return (
    <div className="flex items-center justify-center gap-2 min-h-[400px]">
      <div className="w-4 h-4 rounded-full glass animate-bounce"></div>
      <div className="w-4 h-4 rounded-full glass animate-bounce [animation-delay:-.3s]"></div>
      <div className="w-4 h-4 rounded-full glass animate-bounce [animation-delay:-.5s]"></div>
    </div>
  )
}
