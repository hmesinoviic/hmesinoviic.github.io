import {spawn} from 'node:child_process';
import path from 'node:path';
const child=spawn(process.execPath,[path.resolve('node_modules/next/dist/bin/next'),'dev','--hostname','0.0.0.0',...process.argv.slice(2)],{stdio:'inherit',env:{...process.env,PORTFOLIO_PREVIEW:'true',NEXT_TELEMETRY_DISABLED:'1'}});
child.on('exit',code=>process.exit(code??0));
