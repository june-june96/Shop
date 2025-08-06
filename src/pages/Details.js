import React from 'react'
import { useParams } from 'react-router-dom'
// 07.28
import { addItem } from './store';
import { useDispatch } from 'react-redux';

export default function Details(props) {

    const {bests} = props;
    const {id} = useParams();
    const dispatch = useDispatch();

  return (
    <div>
      <h1>Details page</h1>
      <img src={bests[id].image} style={{width: 500}}/>
      <h4>{bests[id].title}</h4>
      <p>{bests[id].desc}</p>
      <p>{bests[id].price}</p>
      <button onClick={
        () => dispatch(addItem({id: bests[id].id, title: bests[id].title, count:1}))
      }>장바구니</button>
    </div>
  )
}

// 디테일페이지ㅡ 메인페이지에 장바구니가 추가되었습니다 넣기 alert
// price 추가
// - 빠지는거 까지 추가
// 중간통계 (3000 * n)
// 상품 이미지 추가
// cart 추가하면 cart위에다가 숫자 올려넣기
