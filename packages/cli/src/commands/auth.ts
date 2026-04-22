import type { CommandModule } from 'yargs';
import { loginCommand } from './auth/login.js';
import { logoutCommand } from './auth/logout.js';
import { initializeOutputListenersAndFlush } from '../gemini.js';
import { defer } from '../deferred.js';

export const authCommand: CommandModule = {
  command: 'auth <command>',
  describe: 'Manage Gemini CLI authentication.',
  builder: (yargs) =>
    yargs
      .middleware((argv) => {
        initializeOutputListenersAndFlush();
        argv['isCommand'] = true;
      })
      .command(defer(loginCommand, 'auth'))
      .command(defer(logoutCommand, 'auth'))
      .demandCommand(1, 'You need at least one command before continuing.')
      .version(false),
  handler: () => {
    // This handler is not called when a subcommand is provided.
    // Yargs will show the help menu.
  },
};
