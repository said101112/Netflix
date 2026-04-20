const Input = ({ icon: Icon, ...props }) => {
  return (
    <div className="relative mb-1">
      <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
        <Icon className="size-4 text-vimo-muted" />
      </div>
      <input
        {...props}
        className="w-full pl-10 pr-3 py-3 bg-vimo-surface rounded-lg border border-vimo-border focus:border-vimo-brand/40 outline-none text-white text-sm placeholder-vimo-muted transition-vimo"
      />
    </div>
  );
};
export default Input;
