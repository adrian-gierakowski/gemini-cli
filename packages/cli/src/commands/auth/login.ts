import type { CommandModule } from 'yargs';
import { initializeOutputListenersAndFlush } from '../../gemini.js';
import { AuthType } from '@google/gemini-cli-core';
import { SettingScope, loadSettings } from '../../config/settings.js';
import { loadCliConfig, type CliArgs } from '../../config/config.js';

export const loginCommand: CommandModule = {
  command: 'login',
  describe: 'Log in to Gemini CLI',
  builder: (yargs) =>
    yargs
      .option('type', {
        type: 'string',
        choices: Object.values(AuthType),
        description: 'The authentication type to use',
      }),
  handler: async (argv) => {
    initializeOutputListenersAndFlush();
    const settings = await loadSettings();
    const config = await loadCliConfig(settings.merged, 'cli-login', argv as unknown as CliArgs, {
      projectHooks: settings.workspace.settings.hooks,
    });

    // Default to Google Login if not specified
    const authType = (argv['type'] as AuthType) || AuthType.LOGIN_WITH_GOOGLE;

    // Set the selected auth type in settings
    settings.setValue(
      SettingScope.User,
      'security.auth.selectedType',
      authType,
    );

    try {
      await config.refreshAuth(authType);
      process.stdout.write(`Successfully logged in using ${authType}.\n`);
      process.exit(0);
    } catch (e) {
      process.stderr.write(`Failed to log in: ${e}\n`);
      process.exit(1);
    }
  },
};
