import React from 'react'
import { Outlet } from 'react-router-dom'

export default function About() {
  return (
    <div>
        <h1>About Page</h1>
        {/* routing 기법 : 만들어놓은 컴포넌트가 아래쪽으로 올 수 있도록 하는 것 */}
        {/* outlet : 리액트 라우터(React Router)에서 "중첩 라우팅"을 쓸 때, 자식 컴포넌트가 들어갈 자리 를 미리 마련해주는 자리표(marker) 같은 태그  - 자식요소는
        이 outlet 태그 안에 들어갈 거에요 라고 표시해주는 태그*/}
        {/* Outlet은 About.jsx 내부에 꼭 있어야 자식 컴포넌트가 뜬다! */}
        <Outlet></Outlet>
    </div>
  )
}
