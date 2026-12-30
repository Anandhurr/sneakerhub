import React from 'react'
import RegisterForm from '@/components/RegisterForm'


function page() {
  return (
    <main className="grid min-h-screen place-items-center p-6 max-[480px]:items-start max-[480px]:p-4">
      <section
        className="w-full max-w-[420px] rounded-[18px] border border-[rgba(167,139,250,0.22)] bg-[#171223] p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45),0_0_40px_rgba(139,92,246,0.10)] max-[480px]:mt-8 max-[480px]:px-5 max-[480px]:py-7"
        aria-label="Register"
      >
        <h1 className="m-0 mb-7 text-center text-[2rem] leading-[1.2] max-[480px]:text-[1.75rem]">
          register
        </h1>
        <RegisterForm />
      </section>
    </main>
  )
}


export default page
