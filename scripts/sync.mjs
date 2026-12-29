
import { readFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';

const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    cyan: '\x1b[36m',
    yellow: '\x1b[33m',
    gray: '\x1b[90m',
    bold: '\x1b[1m'
};

const config = {
    endpoint: 'https://adventure.land/mcp',
    token: process.env.AL_TOKEN,
    slot: process.env.AL_SLOT,
    name: process.env.AL_NAME,
    file: 'dist/main.js'
};

function log(label, value, color = colors.cyan) {
    console.log(
        `  ${colors.gray}${label.padEnd(14)}${colors.reset}` +
        `${color}${value}${colors.reset}`
    );
}

async function call(method, args) {
    const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${config.token}`,
            'Content-Type': 'application/json',
            Accept: 'application/json, text/event-stream'
        },
        body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'tools/call',
            params: {
                name: method,
                arguments: args
            }
        }),
        signal: AbortSignal.timeout(10000)
    });

    log(
        'HTTP',
        response.status,
        response.ok ? colors.green : colors.red
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.error || data.result?.isError || !data.result) {
        throw new Error(JSON.stringify(data.error ?? data.result));
    }

    const result = data.result.structuredContent ?? data.result;

    if (result.failed || result.success === false) {
        throw new Error(JSON.stringify(result));
    }

    for (const item of data.result.content ?? []) {
        if (item.type !== 'text') continue;

        let payload;

        try {
            payload = JSON.parse(item.text);
        } catch {
            continue;
        }

        if (payload?.failed || payload?.success === false) {
            throw new Error(JSON.stringify(payload));
        }
    }

    return result;
}

async function sync() {
    const started = performance.now();

    console.log(
        `\n${colors.bold}${colors.cyan}` +
        `  ADVENTURE LAND | CODE SYNC${colors.reset}`
    );

    console.log(`${colors.gray}  ${'─'.repeat(42)}${colors.reset}`);

    if (!config.token || !config.slot) {
        throw new Error('Missing AL_TOKEN or AL_SLOT');
    }

    const code = await readFile(config.file, 'utf8');
    const size = Buffer.byteLength(code, 'utf8') / 1024;

    log('Time', new Date().toLocaleTimeString());
    log('Script', config.name ?? config.slot);
    log('File', config.file);
    log('Size', `${size.toFixed(2)} KB`);
    log('Lines', code.split('\n').length);
    log('Method', 'save_code');

    const result = await call('save_code', {
        slot: config.slot,
        name: config.name,
        code
    });

    const duration = Math.round(performance.now() - started);

    log('Duration', `${duration} ms`);
    console.log(`${colors.gray}  ${'─'.repeat(42)}${colors.reset}`);

    console.log(
        `  ${colors.green}${colors.bold}` +
        `✔ CODE SYNCHRONIZED${colors.reset}\n`
    );

    if (process.argv.includes('--debug')) {
        console.dir(result, { depth: null, colors: true });
    }
}

sync().catch(error => {
    console.log(`${colors.gray}  ${'─'.repeat(42)}${colors.reset}`);

    console.error(
        `  ${colors.red}${colors.bold}` +
        `✖ SYNCHRONIZATION FAILED${colors.reset}`
    );

    log('Error', error.message, colors.red);
    console.log();

    process.exitCode = 1;
});
