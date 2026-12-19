// screens/PreferencesScreen.js
// The app manager: the framework's Settings screen wired to this app, plus the
// one destructive action the app has - wiping progress. That one is two-step on
// purpose: the first tap only asks, the second one deletes.
import { SettingsScreen as FletBoxSettings, Column, Container, Row, Text, Button, Icon, colors, useState } from 'flet-box';
import { APP_NAME, APP_VERSION, APP_REPO, APP_COMMUNITY, APP_LICENSE, FRAMEWORK_REPO } from '../core/appInfo.js';
import { useProgress, resetProgress } from '../services/progress.js';

export const PreferencesScreen = () => {
    useProgress();
    const [confirming, setConfirming] = useState('prefs:confirm-reset', false);
    const wantsReset = confirming.valueOf() === true;

    return Column({
        width: '100%',
        maxWidth: 640,
        alignSelf: 'center',
        gap: 0,
        children: [
            FletBoxSettings({
                appName: APP_NAME,
                appVersion: APP_VERSION,
                appRepo: APP_REPO,
                frameworkRepo: FRAMEWORK_REPO,
                // The community group row (above Appearance) and the license.
                communityUrl: APP_COMMUNITY,
                license: APP_LICENSE,
            }),
            // This app's own row: it owns the progress, the framework does not.
            Container({
                width: '100%',
                paddingLeft: 16,
                paddingRight: 16,
                paddingBottom: 24,
                children: [
                    Container({
                        width: '100%',
                        padding: 16,
                        borderRadius: 16,
                        borderWidth: 1,
                        borderColor: colors.border,
                        bgColor: colors.card,
                        children: [
                            Column({
                                gap: 12,
                                width: '100%',
                                children: [
                                    Row({
                                        gap: 12,
                                        alignItems: 'flex-start',
                                        width: '100%',
                                        children: [
                                            Icon({ name: 'delete', size: 24, color: colors.dangerStrong }),
                                            Column({
                                                flex: 1,
                                                gap: 4,
                                                children: [
                                                    Text({ text: 'Reiniciar progreso', size: 16, weight: '600', color: colors.text }),
                                                    Text({
                                                        text: 'Borra XP, rachas, logros, capítulos, casos y señales. Los capítulos del libro no se borran.',
                                                        size: 12,
                                                        color: colors.textSecondary,
                                                        lineHeight: 1.4
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    wantsReset
                                        ? Column({
                                              gap: 8,
                                              width: '100%',
                                              children: [
                                                  Text({
                                                      text: '¿Seguro? Esta acción no se puede deshacer.',
                                                      size: 14,
                                                      color: colors.dangerStrong
                                                  }),
                                                  Row({
                                                      gap: 12,
                                                      width: '100%',
                                                      children: [
                                                          Button({
                                                              text: 'Sí, borrar todo',
                                                              bgColor: colors.dangerPlate,
                                                              color: colors.onDanger,
                                                              onPress: () => {
                                                                  resetProgress();
                                                                  setConfirming(false);
                                                              }
                                                          }),
                                                          Button({
                                                              text: 'Cancelar',
                                                              variant: 'outlined',
                                                              color: colors.text,
                                                              onPress: () => setConfirming(false)
                                                          })
                                                      ]
                                                  })
                                              ]
                                          })
                                        : Button({
                                              text: 'Reiniciar progreso',
                                              variant: 'outlined',
                                              color: colors.dangerStrong,
                                              borderColor: colors.dangerStrong,
                                              onPress: () => setConfirming(true)
                                          })
                                ]
                            })
                        ]
                    })
                ]
            })
        ]
    });
};

export default PreferencesScreen;
