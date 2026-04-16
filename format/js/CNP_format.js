// -----------------------------------------------------------------------
//
// !\file CNP_random_resolution.py
// !\brief Generate random image resolutions based on a base unit and various modes.
// !\author Colin J.D. Stewart
//
// Copyright (c) 2026 Colin J.D. Stewart. All rights reserved.
//
// -----------------------------------------------------------------------


import { app } from "../../../scripts/app.js";

const NODE_NAME = "CNP Format";
const PREFIX = "arg_";

function getDynamicInputs(node) {
    return node.inputs.filter((input) => input.name && input.name.startsWith(PREFIX));
}

function getTrailingIndex(node) {
    const inputs = getDynamicInputs(node);
    if (inputs.length === 0) {
        return 1;
    }

    const last = inputs[inputs.length - 1];
    const parts = last.name.split("_");
    const index = Number(parts[1]);
    return Number.isFinite(index) ? index + 1 : inputs.length + 1;
}

function ensureTrailingEmptyInput(node) {
    const dynamicInputs = getDynamicInputs(node);
    if (dynamicInputs.length === 0) {
        node.addInput(`${PREFIX}1`, "*");
        return;
    }

    const last = dynamicInputs[dynamicInputs.length - 1];
    const lastHasLink = !!last.link;

    if (lastHasLink) {
        node.addInput(`${PREFIX}${getTrailingIndex(node)}`, "*");
    }
}

function pruneUnusedInputs(node) {
    const dynamicInputs = getDynamicInputs(node);
    for (let i = dynamicInputs.length - 2; i >= 0; i -= 1) {
        const input = dynamicInputs[i];
        if (!input.link) {
            const idx = node.inputs.indexOf(input);
            if (idx >= 0) {
                node.removeInput(idx);
            }
        }
    }
}

function refreshDynamicInputs(node) {
    pruneUnusedInputs(node);
    ensureTrailingEmptyInput(node);
    node.setDirtyCanvas(true, true);
}

app.registerExtension({
    name: "ComfyNodesPlus.CNPFormat",
    async nodeCreated(node) {
        if (node.constructor.type !== NODE_NAME) {
            return;
        }

        const originalOnConnectionsChange = node.onConnectionsChange?.bind(node);
        node.onConnectionsChange = function (...args) {
            const result = originalOnConnectionsChange ? originalOnConnectionsChange(...args) : undefined;
            refreshDynamicInputs(this);
            return result;
        };

        const originalConfigure = node.onConfigure?.bind(node);
        node.onConfigure = function (...args) {
            const result = originalConfigure ? originalConfigure(...args) : undefined;
            refreshDynamicInputs(this);
            return result;
        };

        refreshDynamicInputs(node);
    },
});