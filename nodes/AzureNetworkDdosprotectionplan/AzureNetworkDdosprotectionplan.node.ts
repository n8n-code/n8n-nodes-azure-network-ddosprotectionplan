import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureNetworkDdosprotectionplan implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Network Ddosprotectionplan',
                name: 'N8nDevAzureNetworkDdosprotectionplan',
                icon: { light: 'file:./azure-network-ddosprotectionplan.png', dark: 'file:./azure-network-ddosprotectionplan.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Network Management API manages network resources via RESTful web services.',
                defaults: { name: 'Azure Network Ddosprotectionplan' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureNetworkDdosprotectionplanApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
