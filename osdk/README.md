<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-8311 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-831-v1`
- **Display Name**: ISCO-8311 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isco8311ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco8311ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isco8311SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISCO-8311).
- `Isco8311ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ShokugyoGyoseiBunrui.
- `Isco8311CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISCO-8311 concepts to external registries.
- `Isco8311Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISCO-8311.
