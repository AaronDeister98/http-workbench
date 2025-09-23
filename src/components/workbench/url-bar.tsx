import { Box, MenuItem, Select, TextField } from "@mui/material";

import { useStore } from "zustand";
import { requestStore } from "../state/request/request";
import { CallButton } from "./call-button";
import { MethodSelect } from "./method-select";


export function UrlBar() {
    const { requestState, setRequestState } = useStore(requestStore)
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

            <TextField
                label='URL'
                title='URL'
                variant="outlined"
                size='small'
                style={{ minWidth: 600 }}
                value={requestState.url ?? 'https://api.restful-api.dev/objects'}
                onChange={e => setRequestState({ ...requestState, url: e.target.value })}
                slotProps={{
                    input: {
                        startAdornment: <MethodSelect />,
                        endAdornment: <CallButton />
                    }
                }}
            />
        </Box>
    )
}