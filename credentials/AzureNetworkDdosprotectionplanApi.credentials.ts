import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkDdosprotectionplanApi implements ICredentialType {
        name = 'N8nDevAzureNetworkDdosprotectionplanApi';

        displayName = 'Azure Network Ddosprotectionplan API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkDdosprotectionplan/azure-network-ddosprotectionplan.png', dark: 'file:../nodes/AzureNetworkDdosprotectionplan/azure-network-ddosprotectionplan.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Ddosprotectionplan API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
