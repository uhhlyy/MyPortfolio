import React from 'react'
import LiquidEther from './LiquidEther';
import NavBar from './components/NavBar';

const App = () => {
  return (
    <>
      <NavBar />
      <div className='w-full h-screen relative bg-black flex justify-center items-center pt-16'>
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
          <LiquidEther
            colors={['#5227FF', '#FF9FFC', '#B19EEF']}
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>
        <div className='relative z-10 flex flex-col justify-center items-center'>
          <h1 className='text-white font-bold text-6xl mb-10 justify-center items-center'> Welcome to my Portfolio</h1>
        </div>
      </div>
    </>
  )
}

export default App