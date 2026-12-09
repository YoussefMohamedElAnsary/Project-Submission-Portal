using System;

namespace Reusable_project_Form_
{
    internal static class DatabaseConfiguration
    {
        private const string ConnectionStringEnvironmentVariable = "PORTAL_DB_CONNECTION_STRING";

        public static string GetConnectionString()
        {
            string connectionString = Environment.GetEnvironmentVariable(ConnectionStringEnvironmentVariable);
            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new InvalidOperationException(
                    "Set the PORTAL_DB_CONNECTION_STRING environment variable before starting the application.");
            }

            return connectionString;
        }
    }
}