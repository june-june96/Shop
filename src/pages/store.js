// 07.28
// 저장소를 만들어줘야함 - configureStore와 createSlice 같이 만들기
import { configureStore, createSlice } from "@reduxjs/toolkit";

const user = createSlice({
    name: 'user',
    initialState: {name: '홍길동'},
    reducers:{
        changeName(state){
            state.name = state.name
        },
    },
});

export const{changeName} = user.actions;// userSlice


// 07.28
// cart slice
const cart = createSlice({
    name: 'cart',
    // 정해진 값이 아니라 배열로 받을거다.(빈 장바구니)
    initialState: [],
    reducers :{

        // 내가 선택한 제품의 장바구니 제품을 찾아줘야함(add items)
        addItem(state, action){
            // 장바구니 버튼을 누를 때,  내가 선택한 장바구니 썸네일 id와 일치하면 index값을 받아서 

            //  장바구니 안에서 제품이 있다면 하나 개수를 늘려주고
            const index = state.findIndex((findId) => findId.id === action.payload.id)
            if(index > -1){
                state[index].count++;
            }else{
                // 그렇지않다면 현재 장바구니에 없는 상태이므로 배열에 하나 추가시켜줄거다.
                state.push(action.payload);
            }
        },// addItem

        deleteItem(state, action){
            const index = state.findIndex((findId) => findId.id === action.payload);
            // state.splice() : 배열함수 - index중 하나를 삭제할거다.
            state.splice(index, 1);
        },

        // 추가하는 거 
        addCount(state, action){
            const index = state.findIndex((findId) => findId.id === action.payload);
            state[index].count++;
        },

        // 줄이는거
        subCount(state, action){
            const index = state.findIndex((findId) => findId.id === action.payload);
            state[index].count--;
        }
    },// reducers
});

export const{addItem, deleteItem, addCount, subCount} = cart.actions; // cart_slice



// 정의하면서 한꺼번에 내 보내기
/************ store *************/
export default configureStore({
    reducer:{
        user: user.reducer,
        cart: cart.reducer,
    },
});