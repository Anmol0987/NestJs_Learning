import { SetMetadata } from '@nestjs/common';
import { AuthType } from '../enum/authType.enum';

export const Auth = (...authTypes:AuthType[]) => SetMetadata('authType', authTypes);
