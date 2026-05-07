const AuthForm = ({ title, children }) => {
  return (
    <div className="glass-card mx-auto max-w-md rounded-[2rem] border border-white/10 p-8 shadow-glass">
      <h1 className="text-center text-3xl font-semibold text-white">{title}</h1>
      <div className="mt-6 space-y-6">{children}</div>
    </div>
  );
};

export default AuthForm;
