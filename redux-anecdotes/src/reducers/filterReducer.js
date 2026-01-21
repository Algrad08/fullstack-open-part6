import { createSlice } from '@reduxjs/toolkit'

const anecdotesSlice = createSlice({
    name: 'filter',
    initialState: '',
    reducers: {
        setFilter(state, action) {
            return action.payload
        },
    }
})

export const { setFilter } = anecdotesSlice.actions 
export default anecdotesSlice.reducer