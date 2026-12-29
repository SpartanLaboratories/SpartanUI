/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanUI",
  "generated": "2026-12-29T20:40:16Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "main",
    "sha": "a461d4e"
  },
  "links": {},
  "systems": [],
  "groups": [
    {
      "key": "7",
      "issue": 7,
      "title": "SpartanUI 0.1.0 (tracking)",
      "board": null
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 7,
      "title": "SpartanUI 0.1.0 (tracking)",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "repo": "SpartanLabsGaming/MyGameClient",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "7",
      "order": 0
    },
    {
      "issue": 2,
      "title": "Adopt the organization's Dokka and project site standard",
      "state": "OPEN",
      "created": "2026-11-08",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": "feat/issue-2-dokka-project-site",
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "in-progress",
      "tracker": {
        "branch": "feat/issue-2-dokka-project-site",
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 0
    }
  ],
  "roadmap": [
    {
      "issue": 7,
      "title": "SpartanUI 0.1.0 (tracking)",
      "state": "OPEN",
      "board": null,
      "items": []
    }
  ],
  "unscheduled": [
    {
      "issue": 2,
      "title": "Adopt the organization's Dokka and project site standard",
      "labels": [],
      "created": "2026-11-08",
      "system": null,
      "unassigned": true
    }
  ],
  "issues": [
    {
      "issue": 2,
      "state": "OPEN",
      "created": "2026-11-08"
    },
    {
      "issue": 7,
      "state": "OPEN",
      "created": "2026-12-25"
    }
  ]
}
);
