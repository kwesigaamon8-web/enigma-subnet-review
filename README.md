# ENIGMA Subnet Review

**2026 Bittensor Global Hackathon · Track 2 · Developer Tools & Infrastructure**

Five slots changed hands. How many new hotkeys joined? In this demo the answer is three. Two existing hotkeys traded places. Counting every changed slot as a new participant would distort a subnet incident report.

ENIGMA compares two finalized metagraph snapshots offline. It tracks individual hotkeys across UID changes, identifies validator permit transitions and calculates each permitted validator’s distance from the activity cutoff. An operator can share a JSON report that another reviewer can reproduce using the same snapshots.

## Try the interactive walkthrough

[Download the project ZIP](https://github.com/kwesigaamon8-web/enigma-subnet-review/archive/refs/heads/main.zip), extract it and open **index.html** in a modern browser. Everything runs locally. The demo needs no installation, API account, wallet or network connection.

Select **Start walkthrough** and advance with **Next**. The dashboard applies each filter as you go.

1. **Count arrivals.** Inspect the eight affected hotkeys. Three arrived, three disappeared and two moved.
2. **Trace a score.** Follow demo-10 from UID 10 to 11. Its incentive ratio fell from 8% to 2%, a decline of six percentage points.
3. **Check permits.** Two continuing hotkeys changed roles. The report skips comparisons of miner incentives across these transitions.
4. **Inspect activity.** At a cutoff of 720 blocks, one validator is exactly on the boundary and a second is 25 blocks past it. Read the activity flag alongside the block difference.

Select **Download JSON report** for all rows, including those hidden by a filter. Starting the tour or resetting the demo replaces the displayed comparison. Save any work first.

## Compare your own files

Use two complete JSON responses following the [Bittensor.ai v2 subnet metagraph reference](https://bittensor.ai/docs/reference/subnets/subnets-metagraph-get). Expand the file controls, select the earlier and later files and choose **Compare files**. Use the same chain and source for both. Keep any API credentials outside the snapshots. The page reads data in memory. The report includes public hotkeys, so inspect it before sharing.

Each file may contain up to 4,096 neurons and occupy up to 8 MiB. Here is a minimal synthetic earlier snapshot.

```json
{
  "meta": {
    "netuid": 17, "generation": 8100000, "mechanism": 0,
    "activity_cutoff_blocks": 720,
    "at": { "height": 8240000, "finalized": true }
  },
  "data": {
    "summary": { "neurons": 1 },
    "neurons": [
      { "uid": 0, "hotkey": "demo-00", "validator_permit": true,
        "active": true, "last_update_height": 8239300, "incentive_ratio": "0.000000" }
    ]
  }
}
```

For a later fixture, copy the file and change height to 8240025 and active to false. The validator should be five blocks past cutoff.

## How the comparison works

- The parser checks finality flags, increasing heights, matching subnet, generation and mechanism, unique UIDs and hotkeys, and the declared row count. An invalid comparison leaves the last valid report in place.
- Separate maps keyed by UID and by hotkey distinguish slot replacement from membership changes. An absent hotkey simply means it was missing from the second input. An operator can control several hotkeys.
- For a validator, remaining blocks equal the cutoff minus the difference between snapshot height and last update height. Only negative values count as past cutoff. Unknown values stay unknown. The upstream active flag remains independent.
- Incentive ratios are decimal strings with up to six places. The engine subtracts integer millionths for continuing hotkeys with both permits explicitly false and presents percentage points. A missing score produces no delta.
- Building the maps takes linear time. Sorting the output costs O(n log n). The report records the block pair, comparison scope, summary, slot changes and per-hotkey evidence.

The prototype uses synthetic fixtures. Live API interoperability remains unverified. It trusts source metadata and cannot authenticate an export, verify chain finality independently or explain events between blocks. It performs no signing or trading.

## Tests

Click **Run checks** for 23 deterministic engine checks. With Node.js 18 or later, run `node test.cjs` from the extracted folder. The test runner also exercises the tour, file comparison, error recovery and reset with a DOM stub, plus a 256-slot rotation with zero new hotkeys. No packages are required.

## Go-to-market pitch

Start with subnet operators reviewing incidents and validator teams handing off shifts. Offer the standalone file and walkthrough through the open-source repository. Ask pilot teams to compare their weekly manual reports against the exported evidence and measure review time and mistaken turnover counts. If repeat usage warrants it, offer paid integration and scheduled reporting support while keeping the local comparison tool free under MIT.

## Project history

Solo project by Kwesiga Amon (@kwesigaamon8-web). Built on 29 December 2026 for this event with OpenAI Codex assistance for design, implementation, tests and documentation. ENIGMA is an existing project name. The comparison tool, synthetic fixtures and walkthrough were created for this entry. Independent project, with no official affiliation. See [LICENSE](LICENSE).
