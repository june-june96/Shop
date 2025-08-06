import React from 'react'
import Table from 'react-bootstrap/Table';

import { useSelector, useDispatch } from 'react-redux'
import { deleteItem, addCount, subCount } from './store';

export default function Cart() {

    const state = useSelector((state) => state);
    // 객체변수로 선언
    const dispatch = useDispatch();

  return (
    <div>
      <h2>{state.user.name}님의 장바구니</h2>
       <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>상품명</th>
          <th>수량</th>
          {/* 나중에 가격(price), 총 가격 넣기 */}
          <th>변경</th>
        </tr>
      </thead>
      <tbody>
        {
            // 배열순서 값을 i로 받겠다.
            state.cart.map((item, i) => {
                return(
                    <tr key={i}>
                        <td>{state.cart[i].id}</td>
                        <td>{state.cart[i].title}</td>
                        <td>{state.cart[i].count}</td>
                        <td>
                            <button onClick={() => dispatch(addCount(state.cart[i].id))}>+</button>
                            <button onClick={() => dispatch(subCount(state.cart[i].id))}>-</button>
                            <button onClick={() => dispatch(deleteItem(state.cart[i].id))}>삭제</button>
                        </td>
                    </tr>
                )
            })
        }
      </tbody>
    </Table>
    </div>
  )
}
