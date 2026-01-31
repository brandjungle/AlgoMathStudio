/* =====================================================
   AlgoMath Trainer - Graphentheorie Modul
   Interaktive Graph-Visualisierung mit BFS/DFS
   ===================================================== */

(function () {
    'use strict';

    // Graph data structure
    const graph = {
        nodes: [],
        edges: [],
        selectedNode: null
    };

    let canvas, ctx;
    let isShiftPressed = false;

    // Colors
    const colors = {
        node: '#6366f1',
        nodeHover: '#8b5cf6',
        nodeVisited: '#22c55e',
        nodeCurrent: '#f59e0b',
        nodeSelected: '#ef4444',
        edge: '#a1a1aa',
        edgeHighlight: '#6366f1',
        text: '#ffffff',
        background: '#0a0a0f'
    };

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', initGraph);

    function initGraph() {
        canvas = document.getElementById('graph-canvas');
        if (!canvas) return;

        ctx = canvas.getContext('2d');

        // Set actual canvas size
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width || 600;
        canvas.height = rect.height || 400;

        // Event listeners
        canvas.addEventListener('click', handleClick);
        canvas.addEventListener('mousemove', handleMouseMove);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Shift') isShiftPressed = true;
        });
        document.addEventListener('keyup', (e) => {
            if (e.key === 'Shift') isShiftPressed = false;
        });

        // Create sample graph
        createSampleGraph();
        render();
    }

    function createSampleGraph() {
        // Create a sample graph for demonstration
        graph.nodes = [
            { id: 0, x: 100, y: 100, label: 'A' },
            { id: 1, x: 250, y: 80, label: 'B' },
            { id: 2, x: 400, y: 120, label: 'C' },
            { id: 3, x: 150, y: 250, label: 'D' },
            { id: 4, x: 300, y: 220, label: 'E' },
            { id: 5, x: 450, y: 280, label: 'F' }
        ];

        graph.edges = [
            { from: 0, to: 1 },
            { from: 1, to: 2 },
            { from: 0, to: 3 },
            { from: 1, to: 4 },
            { from: 2, to: 5 },
            { from: 3, to: 4 },
            { from: 4, to: 5 }
        ];
    }

    function handleClick(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const clickedNode = findNodeAt(x, y);

        if (isShiftPressed && clickedNode !== null) {
            // Create edge
            if (graph.selectedNode !== null && graph.selectedNode !== clickedNode) {
                const exists = graph.edges.some(edge =>
                    (edge.from === graph.selectedNode && edge.to === clickedNode) ||
                    (edge.from === clickedNode && edge.to === graph.selectedNode)
                );

                if (!exists) {
                    graph.edges.push({ from: graph.selectedNode, to: clickedNode });
                    output(t('graphen.edge_added', {
                        n1: graph.nodes[graph.selectedNode].label,
                        n2: graph.nodes[clickedNode].label
                    }));
                }
            }
            graph.selectedNode = clickedNode;
        } else if (clickedNode !== null) {
            // Select node
            graph.selectedNode = clickedNode;
        } else {
            // Create new node
            const newId = graph.nodes.length;
            const label = String.fromCharCode(65 + newId); // A, B, C, ...
            graph.nodes.push({ id: newId, x, y, label });
            output(t('graphen.node_created', { label }));
        }

        render();
    }

    function handleMouseMove(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const hoveredNode = findNodeAt(x, y);
        canvas.style.cursor = hoveredNode !== null ? 'pointer' : 'crosshair';
    }

    function findNodeAt(x, y) {
        const radius = 25;
        for (let i = graph.nodes.length - 1; i >= 0; i--) {
            const node = graph.nodes[i];
            const dist = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
            if (dist <= radius) return i;
        }
        return null;
    }

    function render(visitedNodes = [], currentNode = null, highlightEdges = []) {
        if (!ctx) return;

        // Clear canvas
        ctx.fillStyle = colors.background;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw edges
        for (const edge of graph.edges) {
            const fromNode = graph.nodes[edge.from];
            const toNode = graph.nodes[edge.to];

            const isHighlighted = highlightEdges.some(e =>
                (e.from === edge.from && e.to === edge.to) ||
                (e.from === edge.to && e.to === edge.from)
            );

            ctx.beginPath();
            ctx.moveTo(fromNode.x, fromNode.y);
            ctx.lineTo(toNode.x, toNode.y);
            ctx.strokeStyle = isHighlighted ? colors.edgeHighlight : colors.edge;
            ctx.lineWidth = isHighlighted ? 3 : 2;
            ctx.stroke();
        }

        // Draw nodes
        for (let i = 0; i < graph.nodes.length; i++) {
            const node = graph.nodes[i];
            let color = colors.node;

            if (i === currentNode) {
                color = colors.nodeCurrent;
            } else if (visitedNodes.includes(i)) {
                color = colors.nodeVisited;
            } else if (i === graph.selectedNode) {
                color = colors.nodeSelected;
            }

            // Node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, 25, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Node label
            ctx.fillStyle = colors.text;
            ctx.font = 'bold 16px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(node.label, node.x, node.y);
        }
    }

    function output(text) {
        const outputDiv = document.getElementById('graph-output');
        if (outputDiv) {
            outputDiv.innerHTML += text + '\n';
            outputDiv.scrollTop = outputDiv.scrollHeight;
        }
    }

    function clearOutput() {
        const outputDiv = document.getElementById('graph-output');
        if (outputDiv) outputDiv.innerHTML = '';
    }

    // Get adjacency list
    function getAdjacencyList() {
        const adj = {};
        for (const node of graph.nodes) {
            adj[node.id] = [];
        }
        for (const edge of graph.edges) {
            adj[edge.from].push(edge.to);
            adj[edge.to].push(edge.from);
        }
        return adj;
    }

    // =====================================================
    // BFS - Breadth First Search
    // =====================================================

    async function runBFS() {
        if (graph.nodes.length === 0) {
            showToast(t('graphen.error_no_graph'), 'error');
            return;
        }

        clearOutput();
        output(t('graphen.bfs_title') + '\n');

        const startNode = graph.selectedNode !== null ? graph.selectedNode : 0;
        output(t('graphen.start_node', { node: graph.nodes[startNode].label }) + '\n');

        const adj = getAdjacencyList();
        const visited = new Set();
        const queue = [startNode];
        const visitOrder = [];
        const visitedEdges = [];

        visited.add(startNode);

        while (queue.length > 0) {
            const current = queue.shift();
            visitOrder.push(current);

            output(t('graphen.visiting', { node: graph.nodes[current].label }));
            output(t('graphen.queue', { q: queue.map(n => graph.nodes[n].label).join(', ') }));

            // Visualize
            render(visitOrder, current, visitedEdges);
            await sleep(800);

            // Visit neighbors
            for (const neighbor of adj[current]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                    visitedEdges.push({ from: current, to: neighbor });
                    output('  ' + t('graphen.add_to_queue', { node: graph.nodes[neighbor].label }));
                }
            }

            output('');
        }

        output(t('graphen.bfs_finished'));
        output(t('graphen.order', { order: visitOrder.map(n => graph.nodes[n].label).join(' → ') }));

        render(visitOrder, null, visitedEdges);

        if (typeof completeExercise === 'function') {
            completeExercise();
        }
    }

    // =====================================================
    // DFS - Depth First Search
    // =====================================================

    async function runDFS() {
        if (graph.nodes.length === 0) {
            showToast(t('graphen.error_no_graph'), 'error');
            return;
        }

        clearOutput();
        output(t('graphen.dfs_title') + '\n');

        const startNode = graph.selectedNode !== null ? graph.selectedNode : 0;
        output(t('graphen.start_node', { node: graph.nodes[startNode].label }) + '\n');

        const adj = getAdjacencyList();
        const visited = new Set();
        const visitOrder = [];
        const visitedEdges = [];

        async function dfs(node, depth = 0) {
            const indent = '  '.repeat(depth);
            visited.add(node);
            visitOrder.push(node);

            output(`${indent}${t('graphen.visiting', { node: graph.nodes[node].label })}`);

            // Visualize
            render(visitOrder, node, visitedEdges);
            await sleep(600);

            for (const neighbor of adj[node]) {
                if (!visited.has(neighbor)) {
                    visitedEdges.push({ from: node, to: neighbor });
                    output(`${indent}  ${t('graphen.go_to', { node: graph.nodes[neighbor].label })}`);
                    await dfs(neighbor, depth + 1);
                    output(`${indent}  ${t('graphen.back_to', { node: graph.nodes[node].label })}`);

                    render(visitOrder, node, visitedEdges);
                    await sleep(400);
                }
            }
        }

        await dfs(startNode);

        output('\n' + t('graphen.dfs_finished'));
        output(t('graphen.order', { order: visitOrder.map(n => graph.nodes[n].label).join(' → ') }));

        render(visitOrder, null, visitedEdges);

        if (typeof completeExercise === 'function') {
            completeExercise();
        }
    }

    // =====================================================
    // Euler Tour
    // =====================================================

    async function findEuler() {
        if (graph.nodes.length === 0) {
            showToast(t('graphen.error_no_graph'), 'error');
            return;
        }

        clearOutput();
        output(t('graphen.euler_title') + '\n');

        // Calculate degrees
        const degrees = {};
        for (const node of graph.nodes) {
            degrees[node.id] = 0;
        }
        for (const edge of graph.edges) {
            degrees[edge.from]++;
            degrees[edge.to]++;
        }

        output(t('graphen.degrees'));
        let oddDegreeCount = 0;
        for (const node of graph.nodes) {
            const deg = degrees[node.id];
            const isOdd = deg % 2 !== 0;
            if (isOdd) oddDegreeCount++;
            output('  ' + t('graphen.deg_info', {
                node: node.label,
                deg: deg,
                status: isOdd ? t('graphen.odd') : t('graphen.even')
            }));
        }

        output('');

        if (oddDegreeCount === 0) {
            output('✅ ' + t('graphen.euler_tour_yes'));
            output(t('graphen.all_even'));
            showToast(t('graphen.euler_tour_yes'), 'success');
        } else if (oddDegreeCount === 2) {
            output('✅ ' + t('graphen.euler_path_yes'));
            output(t('graphen.odd_count', { count: oddDegreeCount }));
            output(t('graphen.euler_path_desc'));
            showToast(t('graphen.euler_path_yes'), 'success');
        } else {
            output('❌ ' + t('graphen.euler_no'));
            output(t('graphen.odd_count', { count: oddDegreeCount }));
            output(t('graphen.euler_no_desc'));
            showToast(t('graphen.euler_no'), 'error');
        }

        if (typeof completeExercise === 'function') {
            completeExercise();
        }
    }

    // =====================================================
    // Reset Graph
    // =====================================================

    function reset() {
        graph.nodes = [];
        graph.edges = [];
        graph.selectedNode = null;
        clearOutput();
        createSampleGraph();
        render();
        output(t('graphen.reset'));
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Export to global namespace
    AlgoMath.Graphen = {
        reset,
        runBFS,
        runDFS,
        findEuler
    };

})();
