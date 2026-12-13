'use strict';
// Existing self-contained snapshots: no upload or hosted snapshot service.
window.resolveShareURL=async url=>url;
window.fetchSnapshotHash=async()=>location.hash.slice(1);
