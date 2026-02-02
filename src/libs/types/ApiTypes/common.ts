import { MCU_CommandStage } from '@panel/types';
import { z } from 'zod';

/* 
#################
##    Types    ##
#################
*/

type ErrorResponse = {
  successful: false;
  errorCode: number;
  errorMsg: string;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
type SuccessfulResponse = {
  successful: true;
  result: any;
};

export type ApiResponse = SuccessfulResponse | ErrorResponse;

export type SubmitCommndResponse = z.infer<typeof SubmitCommandResponseSchema>;

export type RuntimeConfig = z.infer<typeof runtimeConfigSchema>;

/* 
#################
##   Schemas   ##
#################
*/

export const runtimeConfigSchema = z.object({
  API_MCU_COMMAND_TIMEOUT: z.number().positive(),
  API_TIMEOUT: z.number().positive(),
  API_URL: z.string().url(),
  ENTITY_VIEW_FEATURE_FLAG: z.string(),
  PING_URL: z.string().url(),
  SITE_URL: z.string().url(),
});

export const SubmitCommandResponseSchema = z.object({
  commandResult: z.any(),
  commandStage: z.nativeEnum(MCU_CommandStage),
});
