import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
      <section className="flex justify-center w-full  gap-2 mx-auto mt-6">
        <div className="bg-[url('/hero.avif')] bg-cover bg-center text-yellow-400 w-full min-h-[500px] p-8">
          <h1 className="text-4xl font-bold text-center">
            Run Your League Like a Pro
          </h1>
          <p className="text-lg text-white mt-4 text-center" >
            PlayLokal gives organizers the tools to grow, manage, and monetize your leagues—without the chaos of group chats, spreadsheets, manual payments, and jumping between platforms.
          </p>
          <div className="flex justify-center w-full gap-2 mx-auto mt-6">
            <button className="flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      <section className="flex justify-center items-center w-full  gap-2 mx-auto mt-6">
        <div className="w-full">
          <h1 className="text-4xl font-bold text-center">
            Features
          </h1>
          <div className="flex flex-row justify-center items-center gap-8 mt-6 w-full">
            <div className="flex flex-1 flex-col items-center justify-center">
              <Image width={1000} height={1000} src="/smartRegistration.avif" alt="Smart Registration" className="w-md h-auto" />
              <h2 className='text-[#F58426]'>Smart Registration</h2>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <Image width={1000} height={1000} src="/automatedPayments.avif" alt="Automated Payments" className="w-md h-auto" />
              <h2 className='text-[#F58426]'>Automated Payments</h2>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center">
              <Image width={1000} height={1000} src="/gameSchedulerAndStatsTracker.avif" alt="Game Scheduling & Stats Tracker" className="w-md h-auto" />
              <h2 className='text-[#F58426]'>Game Scheduling & Stats Tracker</h2>
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center w-full  gap-2 mx-auto mt-6">

      </section>

    </main>
  );
}
