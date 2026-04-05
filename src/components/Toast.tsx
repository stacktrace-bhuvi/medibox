// src/components/Toast.tsx


interface ToastProps {
  message: string;
}

export default function Toast({ message }: ToastProps) {
  return (
    <div className="fixed top-6 right-6 z-50 bg-primary-600 text-white px-6 py-3 rounded-xl shadow-lg animate-fade-in">
      {message}
    </div>
  );
}
