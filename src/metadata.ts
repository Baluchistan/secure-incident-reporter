export function stripMetadata(payload: any) {
    // Specifically strip identifiers commonly used by state telecom monitoring
    delete payload.imei;
    delete payload.network_cell;
    return payload;
}
