/* eslint-disable react-refresh/only-export-components */
import * as React from 'react'

export interface User {
  id: string
  email: string
  name: string
  role: string
}

export interface Organization {
  id: string
  name: string
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  organization: Organization | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, orgName: string) => Promise<void>
  forgotPassword: (email: string) => Promise<void>
  logout: () => void
  switchOrganization: (orgId: string, orgName: string) => void
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(() => {
    return localStorage.getItem('zbooks_auth') === 'true'
  })
  const [user, setUser] = React.useState<User | null>(() => {
    const storedUser = localStorage.getItem('zbooks_user')
    try {
      return storedUser ? JSON.parse(storedUser) : null
    } catch {
      return null
    }
  })
  const [organization, setOrganization] = React.useState<Organization | null>(() => {
    const storedOrg = localStorage.getItem('zbooks_org')
    try {
      return storedOrg ? JSON.parse(storedOrg) : null
    } catch {
      return null
    }
  })
  const [isLoading, setIsLoading] = React.useState<boolean>(false)

  const login = async (email: string, _password: string) => {
    setIsLoading(true)
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const mockUser: User = {
      id: 'usr_1',
      email,
      name: email.split('@')[0].toUpperCase(),
      role: 'Admin', // Default role is Admin
    }
    const mockOrg: Organization = {
      id: 'org_1',
      name: 'Acme Holdings Ltd',
    }

    localStorage.setItem('zbooks_auth', 'true')
    localStorage.setItem('zbooks_user', JSON.stringify(mockUser))
    localStorage.setItem('zbooks_org', JSON.stringify(mockOrg))

    setIsAuthenticated(true)
    setUser(mockUser)
    setOrganization(mockOrg)
    setIsLoading(false)
  }

  const signup = async (name: string, email: string, orgName: string) => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: `usr_${Math.random().toString(36).substr(2, 9)}`,
      email,
      name,
      role: 'Admin',
    }
    const mockOrg: Organization = {
      id: `org_${Math.random().toString(36).substr(2, 9)}`,
      name: orgName,
    }

    localStorage.setItem('zbooks_auth', 'true')
    localStorage.setItem('zbooks_user', JSON.stringify(mockUser))
    localStorage.setItem('zbooks_org', JSON.stringify(mockOrg))

    setIsAuthenticated(true)
    setUser(mockUser)
    setOrganization(mockOrg)
    setIsLoading(false)
  }

  const forgotPassword = async (email: string) => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    console.log(`Password reset instruction sent to: ${email}`)
    setIsLoading(false)
  }

  const logout = () => {
    localStorage.removeItem('zbooks_auth')
    localStorage.removeItem('zbooks_user')
    localStorage.removeItem('zbooks_org')
    setIsAuthenticated(false)
    setUser(null)
    setOrganization(null)
  }

  const switchOrganization = (orgId: string, orgName: string) => {
    const updatedOrg = { id: orgId, name: orgName }
    localStorage.setItem('zbooks_org', JSON.stringify(updatedOrg))
    setOrganization(updatedOrg)
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        organization,
        isLoading,
        login,
        signup,
        forgotPassword,
        logout,
        switchOrganization,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
