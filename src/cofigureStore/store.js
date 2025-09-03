import {createStore} from "../redux/CreateStore.js";
import {accountReducer} from "../reducer/accountReducer.js";

const initialStore = {
    balance: 0
};
export const store = createStore(accountReducer, initialStore);