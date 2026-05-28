import { Request, Response } from 'express';

export const getStatus = (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      service: 'vaultx-poc-api',
      environment: process.env.NODE_ENV || 'development',
      publicVaultAddress: process.env.PUBLIC_VAULT_ADDRESS || '0xBb569C738f56348B21a84D520f679fe41Fd01cc5',
      frontendReady: true,
      contractDeploymentReady: false,
      assetRegistryReady: false,
      lastUpdated: new Date().toISOString(),
      uptimeSeconds: process.uptime(),
      version: '1.0.0'
    }
  });
};
