import { awscdk, github, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Kazuho CryerShinozuka',
  authorAddress: 'malaysia.cryer@gmail.com',
  cdkVersion: '2.185.0',
  defaultReleaseBranch: 'main',
  packageManager: javascript.NodePackageManager.YARN_CLASSIC,
  githubOptions: {
    pullRequestLintOptions: {
      trigger: github.PullRequestLintTrigger.PULL_REQUEST,
    },
  },
  jsiiVersion: '~6.0.0',
  name: 'cdk-vpc-endpoint-with-private-ip',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/badmintoncryer/cdk-vpc-endpoint-with-private-ip.git',

  keywords: ['aws', 'cdk', 'ec2', 'aws-cdk'],
  gitignore: ['*.js', '*.d.ts', '!test/.*.snapshot/**/*', '.tmp'],
  deps: [],
  description: 'CDK Construct for a VPC Endpoint with private IPs',
  devDeps: [
    '@aws-cdk/integ-runner@2.185.0-alpha.0',
    '@aws-cdk/integ-tests-alpha@2.185.0-alpha.0',
  ],
  releaseToNpm: true,
  packageName: 'cdk-vpc-endpoint-with-private-ip',
  npmTrustedPublishing: true,
  workflowNodeVersion: '26',
  publishToPypi: {
    distName: 'cdk-vpc-endpoint-with-private-ip',
    module: 'cdk_vpc_endpoint_with_private_ip',
    trustedPublishing: true,
  },
});
project.projectBuild.testTask.exec(
  'yarn tsc -p test/tsconfig.json --noEmit false --outDir . && yarn integ-runner',
);
project.synth();
