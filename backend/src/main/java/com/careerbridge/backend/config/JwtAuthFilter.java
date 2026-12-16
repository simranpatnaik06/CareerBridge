
package com.careerbridge.backend.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;

    public JwtAuthFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

  @Override
protected boolean shouldNotFilter(HttpServletRequest request) {

    if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
        return true;
    }

    String path = request.getRequestURI();

    return !path.startsWith("/api/student/")
            && !path.startsWith("/api/admin/")
            && !path.equals("/api/auth/me");
}

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Authorization token is required."
            );
            return;
        }

        String email;
        String role;

        try {
            String token = authHeader.substring(7);

            if (!jwtUtil.isTokenValid(token)) {
                response.sendError(
                        HttpServletResponse.SC_UNAUTHORIZED,
                        "Invalid or expired token."
                );
                return;
            }

            email = jwtUtil.extractEmail(token);
            role = jwtUtil.extractRole(token);

        } catch (Exception e) {
            response.sendError(
                    HttpServletResponse.SC_UNAUTHORIZED,
                    "Invalid or expired token."
            );
            return;
        }

        String path = request.getRequestURI();

        if (path.startsWith("/api/student/")
                && !"STUDENT".equals(role)) {

            response.sendError(
                    HttpServletResponse.SC_FORBIDDEN,
                    "Student access only."
            );
            return;
        }

        if (path.startsWith("/api/admin/")
                && !"ADMIN".equals(role)) {

            response.sendError(
                    HttpServletResponse.SC_FORBIDDEN,
                    "Admin access only."
            );
            return;
        }

        request.setAttribute("authenticatedEmail", email);
        request.setAttribute("authenticatedRole", role);

        filterChain.doFilter(request, response);
    }
}
