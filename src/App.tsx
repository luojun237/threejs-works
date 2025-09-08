import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const projectList = [
    {
      name: '小车运动线路图',
      url: 'https://www.baidu.com'
    },
    {
      name: '智慧园区监控',
      url: 'https://www.baidu.com'
    }
  ]

  return (
    <>
     <div className='text-3xl font-bold underline'>
      <ul>
        {
          projectList.map((item) => (
            <li key={item.name}>
              <a href={item.url}>{item.name}</a>
            </li>
          ))
        }
      </ul>
     </div>
    </>
  )
}

export default App
