import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class LookupKeyApi implements ICredentialType {
	name = 'lookupKeyApi';
	displayName = 'LookupKey API';
	documentationUrl = 'https://lookupkey.com/docs';
	icon: Icon = { light: 'file:../icons/lookupkey.svg', dark: 'file:../icons/lookupkey.dark.svg' };
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your LookupKey API key (starts with lk_live_). Create one at lookupkey.com/dashboard.',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.apiKey}}' } },
	};
	test: ICredentialTestRequest = {
		request: { baseURL: 'https://lookupkey.com/api/v1', url: '/account', method: 'GET' },
	};
}
