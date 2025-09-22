export default function Header() {
  return (
    <header className='bg-blue-600 text-white shadow'>
      <div className='max-w-6xl mx-auto px-4 py-3 flex items-center justify-between'>
        <div className='flex items-center space-x-3'>
          <img
            src='/speedychui.png'
            alt='Parcel Tracker Logo'
            className='h-8 w-8 object-contain'
          />
          <h1 className='text-2xl font-bold tracking-tight'>
            SpeedyChui Parcel Tracker
          </h1>
        </div>
      </div>
    </header>
  );
}
