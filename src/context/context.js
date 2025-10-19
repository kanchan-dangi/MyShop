import {useContext, createContext} from 'react'

export const DataContext = createContext({
    data: [],
    addToCart: (products) =>{}
});


export const DataContextProvider = DataContext.Provider

export default function useData(){
    return useContext(DataContext)
}
