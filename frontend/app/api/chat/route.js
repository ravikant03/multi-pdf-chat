const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8080";

export async function POST(request) {
  try {
    const body = await request.json();

    const response = await fetch(`${backendUrl}/api/v1/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: `Backend is not reachable at ${backendUrl}. Start the backend server first.`,
      },
      {
        status: 503,
      }
    );
  }
}
