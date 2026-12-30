import React from 'react';
function RegisterForm() {
  return (
    <form className="flex flex-col gap-[18px]">
      <div className="flex flex-col gap-2">
        <label className="text-[0.925rem] font-bold text-[#f7f5ff]" htmlFor="username">
          Username
        </label>
        <input
          className="h-[46px] w-full rounded-[9px] border border-[#3a3152] bg-[#100c19] px-[14px] text-[#f7f5ff] outline-none transition-[border-color,box-shadow] duration-[160ms] focus:border-[#8b5cf6] focus:shadow-[0_0_0_4px_rgba(139,92,246,0.16)]"
          type="text"
          id="username"
          name="username"
          autoComplete="username"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-[0.925rem] font-bold text-[#f7f5ff]" htmlFor="password">
          Password
        </label>
        <input
          className="h-[46px] w-full rounded-[9px] border border-[#3a3152] bg-[#100c19] px-[14px] text-[#f7f5ff] outline-none transition-[border-color,box-shadow] duration-[160ms] focus:border-[#8b5cf6] focus:shadow-[0_0_0_4px_rgba(139,92,246,0.16)]"
          type="password"
          id="password"
          name="password"
          autoComplete="current-password"
        />
        <label className="text-[0.925rem] font-bold text-[#f7f5ff]" htmlFor="confirm-password">
          Confirm Password
        </label>
        <input
          className="h-[46px] w-full rounded-[9px] border border-[#3a3152] bg-[#100c19] px-[14px] text-[#f7f5ff] outline-none transition-[border-color,box-shadow] duration-[160ms] focus:border-[#8b5cf6] focus:shadow-[0_0_0_4px_rgba(139,92,246,0.16)]"
          type="password"
          id="confirm-password"
          name="confirm-password"
          autoComplete="current-password"
        />
      </div>
      <button
        className="mt-[6px] h-12 w-full cursor-pointer rounded-[9px] border-0 bg-[#8b5cf6] font-extrabold text-white transition-[background,transform,box-shadow] duration-[160ms] hover:-translate-y-px hover:bg-[#a78bfa] hover:shadow-[0_10px_24px_rgba(139,92,246,0.32)] active:translate-y-0"
        type="submit"
      >
        Register
      </button>
    </form>
  );
}

export default RegisterForm;
