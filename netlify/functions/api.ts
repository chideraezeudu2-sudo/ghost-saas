import { Handler } from "@netlify/functions";

const handler: Handler = async (event, context) => {
  const { httpMethod, path, body: rawBody, headers } = event;

  // Parse body if POST/PUT
  let body: any = {};
  if (rawBody && httpMethod !== "GET") {
    try {
      body = JSON.parse(rawBody);
    } catch (e) {
      body = rawBody;
    }
  }

  // Get auth token
  const authHeader = headers.authorization || "";
  const token = authHeader.replace("Bearer ", "");

  // CORS headers
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };

  // Handle CORS preflight
  if (httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: corsHeaders,
      body: "",
    };
  }

  try {
    // API Routes
    if (path === "/api/health") {
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }),
      };
    }

    // Auth endpoints
    if (path === "/api/auth/signup" && httpMethod === "POST") {
      const { email, password } = body;
      if (!email || !password) {
        return {
          statusCode: 400,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Email and password required" }),
        };
      }
      // TODO: Create user in Supabase
      return {
        statusCode: 201,
        headers: corsHeaders,
        body: JSON.stringify({
          message: "Signup successful",
          user: { email },
          token: "jwt_token_here",
        }),
      };
    }

    if (path === "/api/auth/login" && httpMethod === "POST") {
      const { email, password } = body;
      if (!email || !password) {
        return {
          statusCode: 400,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Email and password required" }),
        };
      }
      // TODO: Authenticate with Supabase
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({
          message: "Login successful",
          user: { email },
          token: "jwt_token_here",
        }),
      };
    }

    // Dashboard stats
    if (path === "/api/dashboard/stats" && httpMethod === "GET") {
      if (!token) {
        return {
          statusCode: 401,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Unauthorized" }),
        };
      }
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({
          totalDomains: 0,
          totalEmailsSent: 0,
          activeSubscription: null,
          usage: { domains: 0, emailsThisMonth: 0 },
        }),
      };
    }

    // Domains
    if (path === "/api/domains" && httpMethod === "GET") {
      if (!token) {
        return {
          statusCode: 401,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Unauthorized" }),
        };
      }
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ domains: [] }),
      };
    }

    if (path === "/api/domains" && httpMethod === "POST") {
      if (!token) {
        return {
          statusCode: 401,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Unauthorized" }),
        };
      }
      const { domain } = body;
      return {
        statusCode: 201,
        headers: corsHeaders,
        body: JSON.stringify({ id: "domain_" + Date.now(), domain, status: "pending" }),
      };
    }

    // Subscriptions
    if (path === "/api/subscriptions" && httpMethod === "GET") {
      if (!token) {
        return {
          statusCode: 401,
          headers: corsHeaders,
          body: JSON.stringify({ error: "Unauthorized" }),
        };
      }
      return {
        statusCode: 200,
        headers: corsHeaders,
        body: JSON.stringify({ subscription: null }),
      };
    }

    // Default 404
    return {
      statusCode: 404,
      headers: corsHeaders,
      body: JSON.stringify({ error: "Not found" }),
    };
  } catch (error) {
    console.error("API Error:", error);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: "Internal server error" }),
    };
  }
};

export { handler };
