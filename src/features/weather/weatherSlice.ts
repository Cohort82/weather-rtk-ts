import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherActions.ts";
import type {WeatherInfo} from "../../utils/types";

const weatherSlice = createSlice({
    name: 'weather',
    initialState: {} as WeatherInfo,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.fulfilled, (_, action) => action.payload)
            .addCase(fetchWeather.rejected, () => ({} as WeatherInfo))
    }
})

export default weatherSlice.reducer