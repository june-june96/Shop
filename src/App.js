// 우리 사이트의 전체 뼈대를 구성하고, 라우팅(페이지 이동)과 공통 레이아웃(Navbar)을 담당.
import './App.css';
// bootstrap css
import 'bootstrap/dist/css/bootstrap.min.css';

// 한꺼번에 하나의 객체로 당겨오는 방법
// react-bootstrap : 부트스트랩을 React에서 쉽게 쓰게 해주는 UI 라이브러리
import{Container, Nav, Navbar, Row, Col} from 'react-bootstrap'
// react-router-dom : 페이지 이동을 위한 라이브러리.
import{ Routes, Route, Link, useNavigate} from 'react-router-dom'
import { useState } from 'react';
import data from './pages/data'
// 07.28
import { useDispatch } from 'react-redux';
import { addItem } from './pages/store';

import About from './pages/About'
import Information from './pages/Information';
import Location from './pages/Location';
import Details from './pages/Details';
// 07.28
import Cart from './pages/Cart'



// React Bootstrap(개별로 당겨오는 방법)
// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';

function App() {

  // 훅(Hook) = 함수형 컴포넌트에서 리액트 기능을 쓸 수 있게 해주는 특수한 함수

  // useNavigate()는 페이지 이동 함수
  const navigate = useNavigate();
  // useState 안에 괄호는 초기값 모든값이므로 best로 값을 당겨서 쓰겠다.
  const [bests] = useState(data);

  // 07.28
  // 변수로 받은 객체 변수로 쓰겠다.
  const dispatch = useDispatch();

  return (
    <div className="App">
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand onClick={() => {navigate('/')}}>Shop</Navbar.Brand>
          <Nav className="me-auto">
            {/* 자바스크립트 실행문이기에 중괄효 열고 객체 변수실행으로 중괄호 한번 더 열기 */}
            <Nav.Link onClick={() => {navigate('/')}}>Home</Nav.Link>
            <Nav.Link onClick={() => {navigate('about')}}>About</Nav.Link>
            <Nav.Link onClick={() => {navigate('about/info')}}>Information</Nav.Link>
            <Nav.Link onClick={() => {navigate('about/loca')}}>Location</Nav.Link>
            <Nav.Link onClick={() => {navigate('cart')}}>Cart</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Routes>
        <Route path='/' element={

          // 정적파일은 환경변수를 사용한다
          <Container>
            <img src={process.env.PUBLIC_URL + './images/visual_main_01.jpg'} alt="비주얼 메인"/>
            <h2>Best 상품</h2>
            <Row>
              {
                bests.map((best, index) => {
                  return(
                    <Col>
                    {/* 변수를 문자열 안에 넣은 것 */}
                      <Link className='thumbnail' to={`details/${index}`}>
                        <img src={best.image} style={{width: 280}}/>
                        <h4>{best.title}</h4>
                        <p>{best.desc}</p>
                        <p>{best.price}</p>
                      </Link>

                      {/* 07.28 */}
                      <button onClick={
                        () => {
                          // dispatch : action과 payload값을 보낼 수 있다.
                          dispatch(addItem({id: best.id, title: best.title, count:1}))
                        }
                      }>장바구니</button>
                    </Col>
                  )
                })
              }
            </Row>
          </Container>

        }/>
        <Route path='about' element={<About/>}>
          <Route path='info' element={<Information/>} />
          <Route path='loca' element={<Location/>} />
        </Route>
        {/*  */}
        <Route path='details/:id' element={<Details bests={bests} />}/>
        {/* 07.28 */}
        <Route path='cart' element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
