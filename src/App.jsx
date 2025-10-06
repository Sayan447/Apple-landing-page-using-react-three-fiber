import { Canvas } from '@react-three/fiber';
import React from 'react';
import './style.css';
import { Environment, OrbitControls, ScrollControls } from '@react-three/drei';
import MacContainer from './MacContainer';

const App = () => {
  return (
    <div className='w-full h-screen m-0 p-0'>
      <div className='navbar line absolute top-0 left-1/2 -translate-x-1/2 flex gap-15 pt-10 pb-3'>
      {['iPhone' , 'iPad' , 'service' , 'ios'].map(e=> <a href='#' className='text-white font-[500] text-lg capitalize'>{e}</a>)}
      </div>

      <div className=" absolute flex flex-col items-center text-white top-32 left-1/2 -translate-x-1/2 m-0 p-0 ">
        <h2 className=' masked text-5xl tracking-tighter font-semibold '>MacBook Pro</h2>

        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae tenetur perspiciatis qui! Ut, distinctio impedit!</p>
        
          <img className='w-max' src="https://www.apple.com/in/macbook-pro/images/overview/welcome/hero_apple_intelligence_headline__d3q0g47xl682_medium_2x.png" alt="" />
        

        


      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        <OrbitControls />
        <Environment
          files={[
            'https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/4k/studio_small_09_4k.exr',
          ]}
        />

        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default App;
