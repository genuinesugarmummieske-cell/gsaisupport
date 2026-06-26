/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        workerThreads: false,
        cpus: 1,
    },
    webpack: (config) => {
        config.externals = [...(config.externals || []), 'bcrypt'];
        return config;
    },
};

module.exports = nextConfig;
