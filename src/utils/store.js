import {configureStore} from '@reduxjs/toolkit';
import bookreducer from "./bookSlice"

const store=configureStore({
    reducer:{
        book:bookreducer
    }

})
export default store;