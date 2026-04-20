import { Loader } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="h-screen">
      <div className="flex justify-center items-center bg-vimo-bg h-full">
        <Loader className="animate-spin text-vimo-brand size-8" />
      </div>
    </div>
  );
};

export default LoadingSpinner;
