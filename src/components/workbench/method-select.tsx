import { Select, MenuItem } from "@mui/material"
import { useStore } from "zustand"
import { requestStore } from "../state/request/request"

export function MethodSelect() {
    const { requestState, setRequestState } = useStore(requestStore)
    return (
        <Select
            sx={{ fontSize: 12, height: 30, width: 80, marginInlineEnd: 1 }}
            labelId="http-method"
            id="http-method"
            value={requestState.method ?? 'GET'}
            label="HTTP Method"
            onChange={e => setRequestState({ ...requestState, method: e.target.value })}
        >
            <MenuItem value={'GET'}>GET</MenuItem>
            <MenuItem value={'POST'}>POST</MenuItem>
            <MenuItem value={'PUT'}>PUT</MenuItem>
            <MenuItem value={'PATCH'}>PATCH</MenuItem>
            <MenuItem value={'DELETE'}>DELETE</MenuItem>
            <MenuItem value={'HEAD'}>HEAD</MenuItem>
            <MenuItem value={'OPTIONS'}>OPTIONS</MenuItem>
        </Select>
    )
}